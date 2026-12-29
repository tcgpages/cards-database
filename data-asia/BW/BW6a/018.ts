import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "イノムー" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "きゅう覚に 優れ 凍っている 地面の 下に 埋もれた キノコだって 探しだすのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウリムー" },

	attacks: [
		{
			name: { ja: "れいとうビーム" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ごどずつき" },
			damage: "40×",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "コインを5回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568556,
				tcgplayer: 601603,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568556,
				tcgplayer: 601603,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [221],
}

export default card
