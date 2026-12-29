import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ドサイドンV" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 230,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ドリルライナー" },
			damage: 80,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ヘビーロックキャノン" },
			damage: 210,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ヘビーロックキャノン」が使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568755 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [464],
}

export default card
