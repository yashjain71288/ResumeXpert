// ResumePDF.jsx
import React from 'react';
import { Document, Page, Text, StyleSheet, View } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Times-Roman',
    fontSize: 12,
    padding: 40,
    lineHeight: 1.6,
    backgroundColor: '#fff',
  },
  section: {
    marginBottom: 10,
  },
  textBlock: {
    whiteSpace: 'pre-wrap',
  },
});

const ResumePDF = ({ content }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.textBlock}>{content}</Text>
      </View>
    </Page>
  </Document>
);

export default ResumePDF;
