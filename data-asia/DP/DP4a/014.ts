import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "すいちゅうでの せいかつに てきした からだに しんかした。 みずに とけると みえなくなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 45,

	attacks: [
		{
			name: { ja: "あらいおとす" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "自分のベンチポケモン全員から、ダメージカウンターをそれぞれ2個ずつとる。" },
		},
		{
			name: { ja: "はかいのうずしお" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数ぶんのエネルギーを、相手からトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698674 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698674 },
		},
	],
	rarity: "Rare",
	dexId: [134],
}

export default card
