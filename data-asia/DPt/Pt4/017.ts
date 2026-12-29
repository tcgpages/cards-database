import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	level: 60,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かえんのじん" },
			effect: { ja: "このポケモンが使うワザの、相手のバトルポケモンに与えるダメージは、自分のベンチの炎ポケモンの数×10ダメージぶん大きくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほのおのつばさ" },
			damage: 30,
			cost: ["Fire"],
		},
		{
			name: { ja: "バーニングテール" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676150,
				tcgplayer: 607664,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676150 },
		},
	],
	rarity: "Holo Rare",
	dexId: [6],
}

export default card
