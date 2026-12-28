import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "エネコロロ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "決まった すみかを 持たないのは 居心地が よく きれいな 場所を 探して 寝床に しているから。" },
	stage: "Stage1",
	evolveFrom: { ja: "エネコ" },

	attacks: [
		{
			name: { ja: "エナジーコントロール" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分の山札から基本エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "おうふくビンタ" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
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
				cardmarket: 568495,
				tcgplayer: 601662,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568495 },
		},
	],
	rarity: "Uncommon",
	dexId: [301],
}

export default card
