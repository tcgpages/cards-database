import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル バリヤード" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "タップダンスが 得意。 冷気で つくった 氷の 床を 蹴り上げ バリヤーの ごとく 身を 守る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リフレクター" },
			cost: ["Water"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "スノーアイス" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570291 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [122],
}

export default card
