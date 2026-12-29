import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "バスラオ" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "乱暴で 有名な ポケモン。 一番の ケンカ相手は 赤筋の バスラオの 群れ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きずにむらがる" },
			damage: "30+",
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564261,
				tcgplayer: 593935,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [550],
}

export default card
