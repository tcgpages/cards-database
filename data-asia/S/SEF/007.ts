import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "トロピウス" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "首の フサが 美味しくて 人気。 暖かい 土地には トロピウスを 育てる 牧場が たくさん。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はっぱをつける" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから草エネルギーを2枚まで選び、ベンチポケモンに好きなようにつける。" },
		},
		{
			name: { ja: "かぜおこし" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 523645 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [357],
}

export default card
