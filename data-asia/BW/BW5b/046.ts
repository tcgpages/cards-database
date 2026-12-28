import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ワシボン" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "脚力で きのみを 砕く。 どんなに 強い 相手でも 勇敢に 立ち向かう 習性。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とりぶえ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、闘タイプの抵抗力を持つポケモンを2枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "するどいくちばし" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569120,
				tcgplayer: 601505,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569120,
				tcgplayer: 601505,
			},
		},
	],
	rarity: "Common",
	dexId: [627],
}

export default card
