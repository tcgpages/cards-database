import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "蒼海の王子マナフィ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "うみのおうじとよばれ うみのポケモンたちの リーダーてきそんざい。うみのしんでんに ゆいいつ たどりつける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アクアリング" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "ハートスワップ" },
			cost: ["Water", "Colorless"],
			effect: {
				ja: "相手のベンチポケモンを1匹選ぶ。その後、そのポケモンと相手のダメージカウンターを、すべてのせ替える。（どちらかのポケモンが、ワザによる効果を受けない状態なら、このワザは失敗。）",
			},
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566551,
				tcgplayer: 613785,
			},
		},
	],
	rarity: "None",
	dexId: [490],
}

export default card
