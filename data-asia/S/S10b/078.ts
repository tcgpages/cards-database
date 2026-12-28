import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "カイリューV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "はかいこうせん" },
			damage: 60,
			cost: ["Water", "Lightning"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "バスターテール" },
			damage: 160,
			cost: ["Water", "Lightning", "Colorless"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576686 },
		},
	],
	regulationMark: "F",
	rarity: "Ultra Rare",
	dexId: [149],
}

export default card
