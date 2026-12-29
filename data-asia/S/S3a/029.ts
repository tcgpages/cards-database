import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ゼルネアス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "頭の ツノが 七色に 輝くとき 永遠の 命を 分け与えると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ジオハント" },
			cost: ["Psychic"],
			effect: { ja: "自分のトラッシュから好きなカードを1枚選び、相手に見せて、手札に加える。" },
		},
		{
			name: { ja: "オーロラゲイン" },
			damage: 100,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571987 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [716],
}

export default card
