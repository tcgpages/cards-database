import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ヤドラン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "ぼんやりしている ヤドランだが シェルダーが 強く しっぽを かむとき なにかが ひらめくらしい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "うわのそら" },
			effect: { ja: "自分のサイドの残り枚数が6枚・4枚・2枚のとき、このポケモンはワザを使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぐうたらずつき" },
			damage: 80,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569250,
				tcgplayer: 601415,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [80],
}

export default card
