import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "強敵に 出会うと 手首から 炎を 噴き出す。 ジャンプで ビルを 跳び越す 脚力。" },
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },

	attacks: [
		{
			name: { ja: "ひろがるほのお" },
			cost: ["Fire"],
			effect: { ja: "自分のトラッシュから炎エネルギーを3枚選び、自分のポケモンに好きなようにつける。" },
		},
		{
			name: { ja: "ヒートブロー" },
			damage: 100,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563854,
				tcgplayer: 603650,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563854,
				tcgplayer: 603650,
			},
		},
	],
	rarity: "Rare",
	dexId: [257],
}

export default card
