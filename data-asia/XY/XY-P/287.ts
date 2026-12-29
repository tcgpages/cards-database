import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "バンギラス" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 160,
	types: ["Darkness"],

	description: { ja: "バンギラスが 暴れると 山が 崩れ 川が 埋まるため 地図を 書き換える ことになる。" },
	stage: "Stage2",
	evolveFrom: { ja: "サナギラス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "いかりのほうこう" },
			effect: {
				ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。自分のトラッシュから、相手がすでにとったサイドの枚数ぶんの悪エネルギーを選び、このポケモンにつける。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ダークマウンテン" },
			damage: "150+",
			cost: ["Darkness", "Darkness", "Darkness", "Darkness", "Darkness"],
			effect: { ja: "自分の山札を上から2枚トラッシュし、その中のサポートの枚数×50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602191,
				cardmarket: 554153,
			},
		},
	],
	rarity: "Promo",
	dexId: [248],
}

export default card
