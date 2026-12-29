import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "モルペコ" },
	illustrator: "kurumitsu",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "頬袋の 電気は 悪タイプの エネルギーに 変化。 お腹が すきすぎて とっても 狂暴。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ビンタ" },
			damage: 30,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709135 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [877],
}

export default card
