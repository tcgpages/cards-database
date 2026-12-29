import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ニャース" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "戦闘的な 海洋民族と 暮らすうちに 鍛えられ 体の あちこちが 黒鉄に 変化した。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つめとぎ" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンの「きりさく」のダメージは「＋60」される。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568553 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [52],
}

export default card
