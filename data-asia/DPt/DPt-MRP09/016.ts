import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],
	stage: "Basic",
	level: 70,

	attacks: [
		{
			name: { ja: "ときのいぶき" },
			damage: "50+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613753 },
		},
	],
	rarity: "None",
	dexId: [483],
	suffix: "SP",
}

export default card
