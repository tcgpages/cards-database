import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ミロカロス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "ミロカロスの 美しい 姿を 見た者は 争いの 気持ちを 忘れてしまうと 言われている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒンバス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "エナジーグレイス" },
			effect: {
				ja: "この特性は、自分の番に1回使えて、使ったなら、このポケモンをきぜつさせる。自分のトラッシュから基本エネルギーを3枚選び、自分のポケモン（「ポケモンEX」をのぞく）1匹につける。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "たきのぼり" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564321,
				tcgplayer: 603379,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564321 },
		},
	],
	rarity: "Rare",
	dexId: [350],
}

export default card
