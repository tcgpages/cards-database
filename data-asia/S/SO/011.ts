import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ボルトロス" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "大空を 飛び回りながら あちこちに 雷を 落として 山火事を 起こすので 嫌われる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アシストスパーク" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "のぞむなら、自分の手札から雷エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "かみなり" },
			damage: 130,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681838,
				tcgplayer: 594000,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [642],
}

export default card
