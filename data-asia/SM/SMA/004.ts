import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "ジュナイパーGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 240,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "フクスロー" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "フェザーアロー" },
			effect: { ja: "自分の番に1回使える。相手のポケモン1匹に、ダメカンを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 90,
			cost: ["Grass", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ホロウハントGX" },
			cost: ["Grass"],
			effect: { ja: "自分のトラッシュにある好きなカードを3枚、相手に見せてから、手札に加える。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 565156,
				tcgplayer: 597561,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [724],
}

export default card
