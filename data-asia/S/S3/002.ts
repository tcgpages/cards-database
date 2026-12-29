import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "パラセクト" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "ムシの 方は ほぼ 死んでいて 本体は 背中の キノコだ。 もげると もう 動かなくなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "パラス" },

	attacks: [
		{
			name: { ja: "きのこタックル" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 110,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568707 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [47],
}

export default card
