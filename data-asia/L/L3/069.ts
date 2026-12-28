import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "エテボース" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "おおきな きの うえで くらす。 なかまと しっぽを つなぐ ことで きもちを つたえあうと いわれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "エイパム" },

	attacks: [
		{
			name: { ja: "おどろかす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを2枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "テールスパンク" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の手札を2枚トラッシュ。トラッシュできないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668854,
				tcgplayer: 608445,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668854 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668854,
				tcgplayer: 608526,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668854 },
		},
	],
	rarity: "Rare",
	dexId: [424],
}

export default card
