import { Card } from "../../../interfaces"
import Set from "../BKv"

const card: Card = {
	set: Set,
	name: { ja: "ビリジオン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "仲間を 守るため 人間に 戦いを 挑んだ ポケモン。 伝説で 語り継がれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ギガドレイン" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "せいなるつるぎ" },
			damage: 100,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「せいなるつるぎ」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 605024,
				cardmarket: 569814,
			},
		},
	],
	rarity: "None",
	dexId: [640],
}

export default card
