import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "雨雲を呼ぶ 神と いわれる。 怒らせると 鐘の音の ような 不気味な 声で 威嚇する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 30,
			cost: ["Metal"],
		},
		{
			name: { ja: "ジャイロボール" },
			damage: 70,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。その後、相手は相手自身のバトルポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570237 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [437],
}

export default card
