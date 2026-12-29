import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ハガネールEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ワイルドエッジ" },
			damage: "80+",
			cost: ["Metal", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、50ダメージを追加してよい。その場合、このポケモンにも20ダメージ。" },
		},
		{
			name: { ja: "アイアンテール" },
			damage: "100×",
			cost: ["Metal", "Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562650,
				tcgplayer: 603253,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562650 },
		},
	],
	rarity: "Double rare",
	dexId: [208],
}

export default card
