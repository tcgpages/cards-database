import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },
	level: 41,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "やせいのまもり" },
			effect: { ja: "このポケモンは、相手の「SPポケモン」のワザによるダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほのおのたてがみ" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "つきあげる" },
			damage: "50+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676153,
				tcgplayer: 607712,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676153 },
		},
	],
	rarity: "Rare",
	dexId: [78],
}

export default card
