import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "メロエッタ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "特殊な 発声法で 歌う メロディは 聞いた者の 感情を 自在に 操る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アクセルスピン" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから闘エネルギーを2枚選び、このポケモンにつける。その後、このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "プリマロンド" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンに超エネルギーがついているなら、50ダメージを追加。" },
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
				cardmarket: 563351,
				tcgplayer: 604023,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563351 },
		},
	],
	rarity: "Rare",
	dexId: [648],
}

export default card
