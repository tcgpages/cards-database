import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "キリンリキ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "しっぽも ちいさい のうを もつ。 うしろから しのびよる あいてを かみついて げきたいする。" },
	stage: "Basic",
	level: 27,

	attacks: [
		{
			name: { ja: "くびをのばす" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「トレーナー」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "サイケこうせん" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699091,
				tcgplayer: 605874,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699091,
				tcgplayer: 605874,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [203],
}

export default card
