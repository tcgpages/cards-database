import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ニドクイン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "ウロコで おおわれた がんじょうな からだで すあなの いりぐちをふさぎ てきから こどもたちを まもる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニドリーナ" },

	attacks: [
		{
			name: { ja: "おんがえし" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分の手札が6枚になるように、自分の山札からカードを引く。" },
		},
		{
			name: { ja: "サイドカウンター" },
			damage: "50+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分のサイドの残り枚数が、相手のサイドの残り枚数より多いなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668818,
				tcgplayer: 608409,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668818 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668818 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668818 },
		},
	],
	rarity: "Rare",
	dexId: [31],
}

export default card
