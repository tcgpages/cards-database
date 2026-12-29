import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ヒドイデ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "棘に 刺されると まず 痺れに 襲われ やがて 掻きむしりたくなる ほどの 痒みに 苦しむのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さいせい" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "どくのしょくしゅ" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568729 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [747],
}

export default card
