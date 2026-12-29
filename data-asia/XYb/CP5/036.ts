import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "宇宙が まだ ない ころに 最初に 生まれた ポケモンと 神話の 中で 語られている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "タイプスイッチ" },
			cost: ["Colorless"],
			effect: { ja: "草\n炎\n水\n雷\n超\n闘\n悪\n鋼\n妖\n竜の中からタイプを1つ選ぶ。次の自分の番の終わりまで、このポケモンは選ばれたタイプになる。" },
		},
		{
			name: { ja: "パワーブラスト" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560412,
				tcgplayer: 606023,
			},
		},
	],
	rarity: "None",
	dexId: [493],
}

export default card
