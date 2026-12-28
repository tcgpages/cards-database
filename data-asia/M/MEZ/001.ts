import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "キバニア" },
	illustrator: "Julie Hang",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "ジャングルを 流れる 大河に 生息。 縄張りに 紛れこんだ 獲物を 集団で 襲う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "20+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709128 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [318],
}

export default card
