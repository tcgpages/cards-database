import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "エムリット" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "かなしみの くるしさと よろこびの とうとさを ひとびとに おしえた。 かんじょうのかみ と よばれている。" },
	stage: "Basic",
	level: 50,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "アッパーマテリアル" },
			effect: { ja: "自分の場に「ユクシー」「アグノム」がいるなら、「ユクシー」「エムリット」「アグノム」全員のにげるエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "テレポートブレイク" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699066,
				tcgplayer: 605814,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699066,
				tcgplayer: 605814,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [481],
}

export default card
