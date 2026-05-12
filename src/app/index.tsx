import React, { useMemo, useState } from "react";

import {
  FlatList,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

const themes = {
  light: {
    background: "#FFFFFF",
    card: "#F5F5F5",
    text: "#1A1A1A",
    subtext: "#666666",
    accent: "#6C63FF",
    border: "#EAEAEA",
    input: "#FAFAFA",
  },

  dark: {
    background: "#121212",
    card: "#1E1E1E",
    text: "#FFFFFF",
    subtext: "#AAAAAA",
    accent: "#9D97FF",
    border: "#2A2A2A",
    input: "#232323",
  },
};

const initialNotes = [
  {
    id: "1",
    title: "Meeting Notes",
    content:
      "Discuss mobile UI improvements and animation ideas for onboarding.",
    date: "12 May 2026",
  }
];

export default function App() {
  const systemScheme = useColorScheme();

  const [manualDark, setManualDark] =
    useState<boolean | null>(null);

  const [search, setSearch] = useState("");

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [showEditor, setShowEditor] =
    useState(false);

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [notes, setNotes] =
    useState(initialNotes);

  const isDark =
    manualDark !== null
      ? manualDark
      : systemScheme === "dark";

  const theme = isDark
    ? themes.dark
    : themes.light;

  const { width } = useWindowDimensions();

  const isTablet = width > 700;

  const filteredNotes = useMemo(() => {
    return notes.filter((note) =>
      note.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search, notes]);

  const saveNote = () => {
    if (!title || !content) return;

    if (editingId) {
      // UPDATE NOTE
      const updatedNotes = notes.map((note) =>
        note.id === editingId
          ? {
              ...note,
              title,
              content,
            }
          : note
      );

      setNotes(updatedNotes);

      setEditingId(null);
    } else {
      // CREATE NOTE
      const newNote = {
        id: Date.now().toString(),
        title,
        content,
        date: new Date().toLocaleDateString(
          "en-GB",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }
        ),
      };

      setNotes([newNote, ...notes]);
    }

    setTitle("");
    setContent("");

    setShowEditor(false);
  };

  const openNewNote = () => {
    setEditingId(null);

    setTitle("");

    setContent("");

    setShowEditor(true);
  };

  const renderNoteCard = ({ item }: any) => (
    <Pressable
      style={StyleSheet.compose(
        styles.noteCard,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          width: isTablet
            ? "48%"
            : "100%",
        }
      )}
    >
      <Text
        style={[
          styles.noteTitle,
          { color: theme.text },
        ]}
      >
        {item.title}
      </Text>

      <Text
        numberOfLines={2}
        style={[
          styles.noteContent,
          { color: theme.subtext },
        ]}
      >
        {item.content}
      </Text>

      <View style={styles.cardFooter}>
        <Text
          style={[
            styles.noteDate,
            { color: theme.subtext },
          ]}
        >
          {item.date}
        </Text>

        <Pressable
          onPress={() => {
            setTitle(item.title);

            setContent(item.content);

            setEditingId(item.id);

            setShowEditor(true);
          }}
          style={[
            styles.editButton,
            {
              backgroundColor:
                theme.accent,
            },
          ]}
        >
          <Text
            style={
              styles.editButtonText
            }
          >
            Edit
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor:
            theme.background,
        },
      ]}
    >
      <StatusBar
        barStyle={
          isDark
            ? "light-content"
            : "dark-content"
        }
      />

      {!showEditor ? (
        /* ========================= */
        /* NOTES SCREEN */
        /* ========================= */

        <View style={styles.screen}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text
                style={[
                  styles.heading,
                  { color: theme.text },
                ]}
              >
                My Notes
              </Text>

              <Text
                style={[
                  styles.subHeading,
                  {
                    color:
                      theme.subtext,
                  },
                ]}
              >
                Organized thoughts &
                ideas
              </Text>
            </View>

            <Switch
              value={isDark}
              onValueChange={
                setManualDark
              }
              trackColor={{
                false: "#D1D5DB",
                true: theme.accent,
              }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* Search */}
          <TextInput
            placeholder="Search notes..."
            placeholderTextColor={
              theme.subtext
            }
            value={search}
            onChangeText={setSearch}
            style={[
              styles.searchInput,
              {
                backgroundColor:
                  theme.input,
                color: theme.text,
                borderColor:
                  theme.border,
              },
            ]}
          />

          {/* Add Button */}
          <Pressable
            onPress={openNewNote}
            style={[
              styles.addButton,
              {
                backgroundColor:
                  theme.accent,
              },
            ]}
          >
            <Text
              style={
                styles.addButtonText
              }
            >
              + Add New Note
            </Text>
          </Pressable>

          {/* Notes List */}
          <FlatList
            data={filteredNotes}
            keyExtractor={(item) =>
              item.id
            }
            renderItem={renderNoteCard}
            numColumns={
              isTablet ? 2 : 1
            }
            columnWrapperStyle={
              isTablet
                ? {
                    justifyContent:
                      "space-between",
                  }
                : undefined
            }
            showsVerticalScrollIndicator={
              false
            }
          />
        </View>
      ) : (
        /* ========================= */
        /* EDITOR SCREEN */
        /* ========================= */

        <KeyboardAvoidingView
          behavior={
            Platform.OS === "ios"
              ? "padding"
              : "height"
          }
          style={styles.editorContainer}
        >
          {/* Header Image */}
          <ImageBackground
            source={{
              uri: "https://images.unsplash.com/photo-1517842645767-c639042777db",
            }}
            style={styles.imageHeader}
            imageStyle={
              styles.imageRadius
            }
          >
            <Text
              style={styles.imageTitle}
            >
              {editingId
                ? "Edit Your Note ✏️"
                : "Write Your Thoughts ✍️"}
            </Text>
          </ImageBackground>

          {/* Title Input */}
          <TextInput
            placeholder="Note title..."
            placeholderTextColor={
              theme.subtext
            }
            value={title}
            onChangeText={setTitle}
            style={[
              styles.titleInput,
              {
                backgroundColor:
                  theme.input,
                color: theme.text,
                borderColor:
                  theme.border,
              },
            ]}
          />

          {/* Content Input */}
          <TextInput
            multiline
            textAlignVertical="top"
            placeholder="Start writing your note..."
            placeholderTextColor={
              theme.subtext
            }
            value={content}
            onChangeText={
              setContent
            }
            style={[
              styles.contentInput,
              {
                backgroundColor:
                  theme.input,
                color: theme.text,
                borderColor:
                  theme.border,
              },
            ]}
          />

          {/* Buttons */}
          <View
            style={styles.buttonRow}
          >
            <Pressable
              onPress={() => {
                setShowEditor(false);

                setEditingId(null);

                setTitle("");

                setContent("");
              }}
              style={StyleSheet.flatten(
                [
                  styles.button,
                  {
                    backgroundColor:
                      "#9CA3AF",
                  },
                ]
              )}
            >
              <Text
                style={
                  styles.buttonText
                }
              >
                Back
              </Text>
            </Pressable>

            <Pressable
              onPress={saveNote}
              style={StyleSheet.flatten(
                [
                  styles.button,
                  {
                    backgroundColor:
                      theme.accent,
                  },
                ]
              )}
            >
              <Text
                style={
                  styles.buttonText
                }
              >
                {editingId
                  ? "Update"
                  : "Save"}
              </Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
  },

  screen: {
    marginTop: 10,
    flex: 1,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: "700",
  },

  subHeading: {
    marginTop: 4,
    fontSize: 15,
  },

  searchInput: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    fontSize: 16,
  },

  addButton: {
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 20,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  noteCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },

  noteTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  noteContent: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 14,
  },

  noteDate: {
    fontSize: 13,
  },

  cardFooter: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  editButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },

  editButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 13,
  },

  editorContainer: {
    flex: 1,
    marginTop: 10,
    paddingBottom: 40,
  },

  imageHeader: {
    height: 180,
    justifyContent: "flex-end",
    padding: 20,
    marginBottom: 20,
  },

  imageRadius: {
    borderRadius: 24,
  },

  imageTitle: {
    color: "#000000",
    fontSize: 28,
    fontWeight: "700",
  },

  titleInput: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 18,
  },

  contentInput: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    minHeight: 220,
    fontSize: 16,
    lineHeight: 26,
    marginBottom: 24,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  button: {
    flex: 0.48,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});