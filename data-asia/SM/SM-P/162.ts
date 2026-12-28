import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ゾロアーク" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "いっぺんに 大勢の 人を 化かす 力を 持つ。 幻の 景色を 見せて 住処を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾロア" },

	attacks: [
		{
			name: { ja: "はかいのツメ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを、1個トラッシュする。" },
		},
		{
			name: { ja: "デスクラッシュ" },
			damage: 120,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "このポケモンについている悪エネルギーを、1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598239,
				cardmarket: 469334,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [571],
}

export default card
