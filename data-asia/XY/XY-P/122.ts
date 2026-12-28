import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "レックウザEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "メガかくせい" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札から「メガレックウザEX」を1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "エアロスクリーム" },
			damage: 130,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602027,
				cardmarket: 553329,
			},
		},
	],
	rarity: "Promo",
	dexId: [384],
}

export default card
