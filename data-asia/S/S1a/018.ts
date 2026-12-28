import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル バリヤード" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "タップダンスが 得意。 冷気で つくった 氷の 床を 蹴り上げ バリヤーの ごとく 身を 守る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こごえるかぜ" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "トリプルスピン" },
			damage: "20×",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570201 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [122],
}

export default card
