import { InputProps } from '@/interfaces/component_interfaces';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export const Input: React.FC<InputProps> = ({
  label,
  description,
  error,
  leftIcon,
  secureTextEntry,
  multiline,
  value,
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const [hide, setHide] = useState(!!secureTextEntry);

  const isTextarea = !!multiline;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      {description ? <Text style={styles.description}>{description}</Text> : null}

      <View
        style={[
          styles.container,
          focused && styles.focused,
          error && styles.error,
          isTextarea && styles.textareaContainer,
        ]}
      >
        {leftIcon && (
          <Ionicons name={leftIcon} size={18} color="#6B7280" style={{ marginRight: 8 }} />
        )}

        <TextInput
          {...props}
          value={value}
          secureTextEntry={hide}
          multiline={multiline}
          style={[styles.input, isTextarea && styles.textarea]}
          placeholderTextColor="#9CA3AF"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />

        {secureTextEntry && (
          <Pressable onPress={() => setHide(!hide)}>
            <Ionicons name={hide ? 'eye-off-outline' : 'eye-outline'} size={20} color="#6B7280" />
          </Pressable>
        )}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },

  description: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
    lineHeight: 16,
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    backgroundColor: '#fff',

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  textareaContainer: {
    height: 120,
    alignItems: 'flex-start',
    paddingVertical: 10,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },

  textarea: {
    textAlignVertical: 'top',
  },

  focused: {
    borderColor: '#3B82F6',
    shadowColor: '#3B82F6',
    shadowOpacity: 0.15,
  },

  error: {
    borderColor: '#EF4444',
  },

  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: '#EF4444',
  },
});
