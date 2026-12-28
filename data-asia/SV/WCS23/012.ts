import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "コノヨザル" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "心に 秘めた 怒りのパワーを こぶしに 込めて 叩きつけると 相手を 骨の髄から 砕く。" },
	stage: "Stage2",
	evolveFrom: { ja: "オコリザル" },

	attacks: [
		{
			name: { ja: "ふんどのこぶし" },
			damage: "70×",
			cost: ["Fighting"],
			effect: { ja: "相手がすでにとったサイドの枚数×70ダメージ。" },
		},
		{
			name: { ja: "ダイナマイトパンチ" },
			damage: 170,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "このポケモンにも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723881,
				tcgplayer: 593336,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [979],
}

export default card
