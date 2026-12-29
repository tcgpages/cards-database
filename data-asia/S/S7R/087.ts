import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "ユキメノコ" },
	illustrator: "Studio Bora Inc.",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ユキワラシ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "しもふらし" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分のトラッシュから水エネルギーを1枚選び、自分のポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "クリスタルブレス" },
			damage: 90,
			cost: ["Water", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569499 },
		},
	],
	regulationMark: "E",
	rarity: "Secret Rare",
	dexId: [478],
}

export default card
