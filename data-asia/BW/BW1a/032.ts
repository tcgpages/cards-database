import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ドリュウズ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "鋼に 進化した ドリルは 鉄板を つらぬく 破壊力。 トンネル工事で 大活躍する。" },
	stage: "Stage1",
	evolveFrom: { ja: "モグリュー" },

	attacks: [
		{
			name: { ja: "メタルクロー" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ドリルライナー" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570022,
				tcgplayer: 600804,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 570022,
				tcgplayer: 600804,
			},
		},
	],
	rarity: "Rare",
	dexId: [530],
}

export default card
