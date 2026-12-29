import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ザマゼンタV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 230,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふくつのたて" },
			effect: { ja: "このポケモンは、相手の「ポケモンVMAX」からワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "アサルトタックル" },
			damage: 130,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568509 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [889],
}

export default card
