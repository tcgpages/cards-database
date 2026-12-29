import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ジグザグマ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "落ち着きなく 走りまわっている。 ほかの ポケモンを 見つけると わざと ぶつかって ケンカを 売る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ミサイルばり" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568760 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [263],
}

export default card
