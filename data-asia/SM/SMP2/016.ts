import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツー" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "何年もの 恐ろしい 遺伝子 研究を 続けた 結果 誕生した ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコジャック" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選ぶ。次の相手の番、このワザを受けたポケモンは、選ばれたワザを使えない。" },
		},
		{
			name: { ja: "ブレイクバーン" },
			damage: 130,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このポケモンについている超エネルギーを、2個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596455 },
		},
	],
	regulationMark: "C",
	rarity: "Uncommon",
	dexId: [150],
}

export default card
