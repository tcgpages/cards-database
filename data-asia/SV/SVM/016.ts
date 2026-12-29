import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモex" },
	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 320,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "たぎるとうし" },
			effect: { ja: "自分の番に1回使える。自分のトラッシュから基本エネルギーを1枚選び、自分のポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "バーニングソルト" },
			damage: 200,
			cost: ["Fire", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801243,
				tcgplayer: 630170,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [257],
}

export default card
