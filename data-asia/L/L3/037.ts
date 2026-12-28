import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "じかんをこえて あちこち さまよう。 セレビィが すがたを あらわした もりは くさきが おいしげるという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みらいよち" },
			cost: ["Psychic"],
			effect: { ja: "自分または相手の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
		{
			name: { ja: "リーフバインド" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668822,
				tcgplayer: 608413,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668822 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668822 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668822 },
		},
	],
	rarity: "Holo Rare",
	dexId: [251],
}

export default card
