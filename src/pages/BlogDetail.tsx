import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, User, Share2, Bookmark } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const blogData = {
  1: {
    title: "10 Tips for a Healthy Heart: Expert Advice from Cardiologists",
    category: "Heart Health",
    author: "Dr. Sarah Johnson",
    date: "Dec 5, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1200&h=600&fit=crop",
    content: `
      <p>Heart disease remains one of the leading causes of death worldwide, but the good news is that many heart conditions are preventable with the right lifestyle choices. Here are 10 expert-backed tips to keep your heart healthy.</p>
      
      <h2>1. Maintain a Balanced Diet</h2>
      <p>A heart-healthy diet includes plenty of fruits, vegetables, whole grains, lean proteins, and healthy fats. Limit your intake of processed foods, saturated fats, and added sugars. The Mediterranean diet has been shown to significantly reduce heart disease risk.</p>
      
      <h2>2. Exercise Regularly</h2>
      <p>Aim for at least 150 minutes of moderate-intensity exercise or 75 minutes of vigorous exercise per week. Regular physical activity helps strengthen your heart muscle, improve blood circulation, and maintain a healthy weight.</p>
      
      <h2>3. Manage Stress</h2>
      <p>Chronic stress can take a toll on your heart. Practice stress-reduction techniques such as meditation, deep breathing exercises, yoga, or simply spending time in nature. Finding healthy ways to cope with stress is essential for cardiovascular health.</p>
      
      <h2>4. Get Enough Sleep</h2>
      <p>Poor sleep quality and duration have been linked to increased heart disease risk. Adults should aim for 7-9 hours of quality sleep per night. Establish a regular sleep schedule and create a relaxing bedtime routine.</p>
      
      <h2>5. Quit Smoking</h2>
      <p>Smoking is one of the most significant risk factors for heart disease. If you smoke, quitting is the single best thing you can do for your heart health. The benefits begin immediately and continue to improve over time.</p>
      
      <h2>6. Limit Alcohol Consumption</h2>
      <p>While moderate alcohol consumption may have some heart benefits, excessive drinking can lead to high blood pressure, heart failure, and stroke. If you drink, do so in moderation.</p>
      
      <h2>7. Monitor Blood Pressure</h2>
      <p>High blood pressure often has no symptoms but can significantly increase your risk of heart disease and stroke. Have your blood pressure checked regularly and take steps to keep it within a healthy range.</p>
      
      <h2>8. Control Cholesterol Levels</h2>
      <p>High cholesterol can lead to plaque buildup in your arteries. Get your cholesterol levels checked regularly and work with your doctor to manage them through diet, exercise, and medication if necessary.</p>
      
      <h2>9. Manage Diabetes</h2>
      <p>Diabetes significantly increases the risk of heart disease. If you have diabetes, work closely with your healthcare team to manage your blood sugar levels and reduce your cardiovascular risk.</p>
      
      <h2>10. Schedule Regular Checkups</h2>
      <p>Regular health screenings can help detect heart disease risk factors early. Work with your healthcare provider to establish a screening schedule that's right for you based on your age and risk factors.</p>
      
      <p>Remember, it's never too late to start taking care of your heart. Small changes in your daily habits can make a big difference in your cardiovascular health. If you have concerns about your heart health, consult with a cardiologist who can provide personalized guidance.</p>
    `,
  },
  2: {
    title: "Understanding Mental Health: Breaking the Stigma",
    category: "Mental Health",
    author: "Dr. Emily Williams",
    date: "Dec 3, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?w=1200&h=600&fit=crop",
    content: `
      <p>Mental health is an integral part of our overall well-being, yet it often carries a stigma that prevents many people from seeking the help they need. It's time to change the conversation around mental health.</p>
      
      <h2>What is Mental Health?</h2>
      <p>Mental health encompasses our emotional, psychological, and social well-being. It affects how we think, feel, and act. Good mental health helps us handle stress, relate to others, and make healthy choices.</p>
      
      <h2>Common Mental Health Conditions</h2>
      <p>Mental health conditions are more common than you might think. They include anxiety disorders, depression, bipolar disorder, and many others. These are real medical conditions that require proper treatment and support.</p>
      
      <h2>Breaking the Stigma</h2>
      <p>One of the biggest barriers to mental health treatment is stigma. We need to talk openly about mental health, educate ourselves and others, and treat mental health conditions with the same importance as physical health conditions.</p>
      
      <h2>Seeking Help</h2>
      <p>If you're struggling with your mental health, please reach out. Talk to a healthcare provider, call a helpline, or confide in someone you trust. Remember, seeking help is a sign of strength, not weakness.</p>
    `,
  },
  3: {
    title: "The Complete Guide to Seasonal Allergies",
    category: "Allergies",
    author: "Dr. Michael Chen",
    date: "Dec 1, 2024",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=1200&h=600&fit=crop",
    content: `
      <p>Seasonal allergies, also known as hay fever or allergic rhinitis, affect millions of people worldwide. Understanding your triggers and treatment options can help you manage symptoms effectively.</p>
      
      <h2>Common Allergens</h2>
      <p>Seasonal allergies are typically triggered by pollen from trees, grasses, and weeds. The specific allergens depend on the time of year and your geographic location.</p>
      
      <h2>Symptoms</h2>
      <p>Common symptoms include sneezing, runny nose, itchy eyes, and congestion. In some cases, allergies can also trigger asthma symptoms or skin reactions.</p>
      
      <h2>Treatment Options</h2>
      <p>Treatment options range from over-the-counter antihistamines to prescription medications. Immunotherapy (allergy shots) may be recommended for severe cases. Consult with an allergist for personalized treatment.</p>
      
      <h2>Prevention Tips</h2>
      <p>Stay informed about pollen counts, keep windows closed during high pollen seasons, shower after being outdoors, and use air purifiers with HEPA filters to reduce indoor allergens.</p>
    `,
  },
};

const BlogDetail = () => {
  const { id } = useParams();
  const blog = id ? blogData[id as "1" | "2" | "3"] : null;

  if (!blog) {
    return (
      <Layout>
        <div className="container-custom py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Blog Not Found</h1>
          <Link to="/" className="text-primary hover:underline">Return to Home</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px]">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container-custom">
            <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <span className="inline-block bg-primary text-primary-foreground text-sm px-3 py-1 rounded-full mb-4">
              {blog.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground max-w-4xl">
              {blog.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <article className="py-12 bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8 pb-8 border-b">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {blog.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {blog.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {blog.readTime}
              </span>
              <div className="flex gap-2 ml-auto">
                <Button variant="outline" size="icon">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Bookmark className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>
        </div>
      </article>
    </Layout>
  );
};

export default BlogDetail;
