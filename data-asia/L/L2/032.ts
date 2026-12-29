import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "グライオン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "はおとを たてずに そらを とぶ。 ながい しっぽで えものを つかまえ キバで きゅうしょを ひとつき。" },
	stage: "Stage1",
	evolveFrom: { ja: "グライガー" },

	attacks: [
		{
			name: { ja: "しのびのキバ" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "ダメカンがのっていない相手のバトルポケモンにダメージを与えたら、そのポケモンをマヒにする。" },
		},
		{
			name: { ja: "どくづき" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669032,
				tcgplayer: 608826,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669032 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669032 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669032 },
		},
	],
	rarity: "Holo Rare",
	dexId: [472],
}

export default card
