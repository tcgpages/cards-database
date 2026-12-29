import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "オオスバメ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "じょうくうを せんかいしながら えものを さがし まっさかさまに きゅうこうかして つかまえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "スバメ" },
	level: 30,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "おおきなつばさ" },
			effect: { ja: "このポケモンにエネルギーがついていないなら、このポケモンのにげるエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "マッハかこう" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、この「オオスバメ」をベンチからバトル場に出した番だけ、「60」になる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698504,
				tcgplayer: 606930,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698504,
				tcgplayer: 606930,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [277],
}

export default card
