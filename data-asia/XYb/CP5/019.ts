import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "メロエッタ" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "特殊な 発声法で 歌う メロディは 聞いた者の 感情を 自在に 操る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ソプラノウェーブ" },
			cost: ["Psychic"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージを、相手のポケモン全員にそれぞれ与える。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "トランスメロディ" },
			damage: 30,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560393,
				tcgplayer: 606041,
			},
		},
	],
	rarity: "None",
	dexId: [648],
}

export default card
