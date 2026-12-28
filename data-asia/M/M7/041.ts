import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ナックラー" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "大きな あごで 邪魔な 岩を 砕きながら 砂を 掘る。 巣穴の 形は スリ鉢状。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やまかじり" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735206 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [328],
}

export default card
