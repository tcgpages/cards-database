import { Card } from "../../../interfaces"
import Set from "../DPt-EPg"

const card: Card = {
	set: Set,
	name: { ja: "ミツハニー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "うまれたときから ３びき いっしょ。 ビークインに よろこんでもらうため いつも はなのミツを あつめている。" },
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: [],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "つきぬける" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678501,
				tcgplayer: 609045,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678501,
				tcgplayer: 609045,
			},
		},
	],
	rarity: "None",
	dexId: [415],
}

export default card
