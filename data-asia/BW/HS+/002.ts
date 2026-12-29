import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "ジャノビー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "生い茂った 草木の 陰を 潜り抜けて 攻撃を 避ける。 巧みな ムチさばきで 反撃。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツタージャ" },

	attacks: [
		{
			name: { ja: "まきつく" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569855 },
		},
	],
	rarity: "None",
	dexId: [496],
}

export default card
