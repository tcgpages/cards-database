import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ソルロック" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "からだを かいてん させると たいようの ような ひかりを はなち てきの めを くらませる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かいふくふうじ" },
			effect: { ja: "自分の場に「ルナトーン」がいるなら、おたがいの場のポケモン全員のHPは、回復しない。" },
		},
	],

	attacks: [
		{
			name: { ja: "サンフラッシュ" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668834,
				tcgplayer: 608425,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668834 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668834,
				tcgplayer: 608506,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668834 },
		},
	],
	rarity: "Holo Rare",
	dexId: [338],
}

export default card
