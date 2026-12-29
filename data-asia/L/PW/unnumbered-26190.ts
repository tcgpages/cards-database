import { Card } from "../../../interfaces"
import Set from "../PW"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "しっぽを たてて まわりの ようすを さぐっていると ときどき かみなりが しっぽに おちてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こんにちは！" },
			cost: ["Colorless"],
			effect: { ja: "相手とあいさつをしよう。その後、おたがいのプレイヤーは、それぞれの山札からカードを1枚引く。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 60,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [{ type: "holo" }],
	rarity: "None",
	dexId: [25],
}

export default card
