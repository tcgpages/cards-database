import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ハーデリア" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "トレーナーを 助けながら 他の ポケモンの 世話もする とても 忠実な ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーテリー" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "とびつく" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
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
				cardmarket: 564540,
				tcgplayer: 603128,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564540,
				tcgplayer: 603128,
			},
		},
	],
	rarity: "Common",
	dexId: [507],
}

export default card
