import { Card } from "../../../interfaces"
import Set from "../Bd"

const card: Card = {
	set: Set,
	name: { ja: "トロピウス" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "くびの フサは 1ねんに 2かい みを つける。 あまくて おいしい。 なんごくの こどもの おやつだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "グリーンコール" },
			cost: ["Grass"],
			effect: { ja: "コインを2回投げ、オモテの数ぶんの草ポケモンを、自分の山札から選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "かぜおこし" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669875,
				tcgplayer: 609456,
			},
		},
	],
	rarity: "None",
	dexId: [357],
}

export default card
