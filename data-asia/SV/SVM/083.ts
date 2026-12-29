import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガex" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ときのさけび" },
			damage: 20,
			cost: ["Metal"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "メタルブラスト" },
			damage: "100+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801326,
				tcgplayer: 630237,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [483],
}

export default card
